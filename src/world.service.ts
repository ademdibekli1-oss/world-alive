import { Injectable, OnModuleInit, OnModuleDestroy, NotFoundException, BadRequestException } from '@nestjs/common';
import { Pool } from 'pg';
import { randomUUID } from 'crypto';

type Nation = { id: string; name: string; leader: string; treasury: number; population: number; army: number; happiness: number; prestige: number; createdAt: string };

@Injectable()
export class WorldService implements OnModuleInit, OnModuleDestroy {
  private pool?: Pool;
  private turn = 1;
  private nationsState: Nation[] = [
    { id: '00000000-0000-4000-8000-000000000001', name: 'Kuzey Federasyonu', leader: 'AI Council', treasury: 180000, population: 420000, army: 3800, happiness: 68, prestige: 52, createdAt: new Date().toISOString() },
    { id: '00000000-0000-4000-8000-000000000002', name: 'Doğu Cumhuriyeti', leader: 'AI Council', treasury: 120000, population: 310000, army: 2900, happiness: 64, prestige: 41, createdAt: new Date().toISOString() },
    { id: '00000000-0000-4000-8000-000000000003', name: 'Güney Birliği', leader: 'AI Council', treasury: 95000, population: 260000, army: 2400, happiness: 71, prestige: 36, createdAt: new Date().toISOString() },
  ];

  async onModuleInit() {
    if (!process.env.DATABASE_URL) return;
    this.pool = new Pool({ connectionString: process.env.DATABASE_URL, ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : undefined });
    await this.pool.query(`CREATE TABLE IF NOT EXISTS world_nations (
      id UUID PRIMARY KEY, name VARCHAR(48) NOT NULL UNIQUE, leader VARCHAR(48) NOT NULL,
      treasury BIGINT NOT NULL DEFAULT 100000, population BIGINT NOT NULL DEFAULT 100000,
      army INTEGER NOT NULL DEFAULT 1000, happiness INTEGER NOT NULL DEFAULT 70,
      prestige INTEGER NOT NULL DEFAULT 0, created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )`);
    const stored = await this.pool.query('SELECT id, name, leader, treasury, population, army, happiness, prestige, created_at FROM world_nations ORDER BY created_at');
    if (stored.rows.length) {
      this.nationsState = stored.rows.map(row => ({ id: row.id, name: row.name, leader: row.leader, treasury: Number(row.treasury), population: Number(row.population), army: row.army, happiness: row.happiness, prestige: row.prestige, createdAt: new Date(row.created_at).toISOString() }));
    } else {
      for (const nation of this.nationsState) {
        await this.pool.query('INSERT INTO world_nations (id,name,leader,treasury,population,army,happiness,prestige) VALUES ($1,$2,$3,$4,$5,$6,$7,$8) ON CONFLICT (id) DO NOTHING', [nation.id,nation.name,nation.leader,nation.treasury,nation.population,nation.army,nation.happiness,nation.prestige]);
      }
    }
  }

  async onModuleDestroy() { await this.pool?.end(); }
  async databaseStatus() {
    if (!this.pool) return 'not-configured';
    try { await this.pool.query('SELECT 1'); return 'connected'; } catch { return 'error'; }
  }
  snapshot() { return { turn: this.turn, nations: this.nationsState.length, data: this.nationsState }; }
  nations() { return this.nationsState; }
  nation(id: string) {
    const nation = this.nationsState.find(item => item.id === id);
    if (!nation) throw new NotFoundException('Nation not found');
    return nation;
  }
  async createNation(name: string, leader: string) {
    const clean = String(name).trim();
    if (clean.length < 3 || clean.length > 48) throw new BadRequestException('Nation name must be 3–48 characters');
    if (this.nationsState.some(item => item.name.toLocaleLowerCase() === clean.toLocaleLowerCase())) throw new BadRequestException('Nation name already exists');
    const nation: Nation = { id: randomUUID(), name: clean, leader: String(leader).slice(0,48), treasury: 125000, population: 100000, army: 1000, happiness: 70, prestige: 10, createdAt: new Date().toISOString() };
    if (this.pool) {
      await this.pool.query('INSERT INTO world_nations (id,name,leader,treasury,population,army,happiness,prestige) VALUES ($1,$2,$3,$4,$5,$6,$7,$8)', [nation.id,nation.name,nation.leader,nation.treasury,nation.population,nation.army,nation.happiness,nation.prestige]);
    }
    this.nationsState.push(nation);
    return nation;
  }
  async advanceTurn() {
    this.turn += 1;
    for (const nation of this.nationsState) {
      nation.treasury += Math.round(nation.population * 0.025) - nation.army * 2;
      nation.population = Math.round(nation.population * 1.002);
      nation.happiness = Math.max(0, Math.min(100, nation.happiness + (nation.treasury > 0 ? 1 : -2)));
    }
    if (this.pool) {
      for (const nation of this.nationsState) {
        await this.pool.query('UPDATE world_nations SET treasury=$2, population=$3, army=$4, happiness=$5, prestige=$6 WHERE id=$1', [nation.id,nation.treasury,nation.population,nation.army,nation.happiness,nation.prestige]);
      }
    }
    return this.snapshot();
  }
}
