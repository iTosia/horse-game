import { describe, it, expect, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import Controls from '@/components/Controls.vue';

const mockStore = {
  state: { raceSchedule: [], isRaceRunning: false },
  getters: { allRoundsCompleted: false },
  dispatch: vi.fn(() => Promise.resolve())
};

describe('Controls', () => {
  it('renders buttons', () => {
    const wrapper = mount(Controls, { global: { mocks: { $store: mockStore } } });
    expect(wrapper.findAll('button').length).toBe(4);
  });

  it('calls generateHorses on button click', async () => {
    const wrapper = mount(Controls, { global: { mocks: { $store: mockStore } } });
    await wrapper.find('button').trigger('click');
    expect(mockStore.dispatch).toHaveBeenCalledWith('generateHorses');
  });
});
