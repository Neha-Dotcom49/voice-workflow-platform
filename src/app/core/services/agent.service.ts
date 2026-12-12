//#region imports
import { Injectable, signal } from '@angular/core';
import { Agent } from '../models';
import { AGENTS } from '../data/mock-data';
//#endregion

//#region service
@Injectable({ providedIn: 'root' })
//#endregion

export class AgentService {
  //#region variables
  private readonly _agents = signal<Agent[]>(AGENTS);
  readonly agents = this._agents.asReadonly();
  //#endregion

  //#region methods
  getById(id: number): Agent | undefined {
    return this._agents().find(a => a.id === id);
  }

  add(data: Omit<Agent, 'id' | 'createdAt'>): Agent {
    const agent: Agent = { ...data, id: Date.now(), createdAt: Date.now() };
    this._agents.update(list => [agent, ...list]);
    return agent;
  }
  //#endregion
}
