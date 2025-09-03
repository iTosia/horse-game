import { describe, it, expect } from 'vitest';
import store from '@/store';

describe('Vuex store', () => {
  it('sets horses via mutation', () => {
    const horses = [{ id: 1, name: 'Horse 1' }];
    store.commit('SET_HORSES', horses);
    expect(store.state.horses).toEqual(horses);
  });

  it('generates race schedule', () => {
    store.commit('SET_HORSES', Array.from({ length: 5 }, (_, i) => ({ id: i + 1, name: `Horse ${i+1}` })));
    store.commit('GENERATE_SCHEDULE');
    expect(store.state.raceSchedule.length).toBe(6);
  });
});
