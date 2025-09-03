import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import HorseIcon from '@/components/HorseIcon.vue';

describe('HorseIcon', () => {
  it('renders with correct style', () => {
    const wrapper = mount(HorseIcon, {
      props: { progress: 50, isRunning: true, speed: 2, color: '#ff0000' }
    });
    const div = wrapper.find('.horse-icon');
    expect(div.attributes('style')).toContain('left: 50%');
    expect(div.html()).toContain('svg');
  });
});
