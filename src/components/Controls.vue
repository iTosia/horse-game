<template>
  <div class="controls-section">
    <button @click="generateRace" :disabled="isRaceRunning">
      Generate racing
    </button>
    <button @click="startRace" :disabled="!isRaceGenerated || isRaceRunning || allRoundsCompleted">
      {{ startButtonText }}
    </button>
    <button @click="pauseRace" :disabled="!isRaceRunning">
      Pause
    </button>
    <button @click="resetRace" :disabled="!allRoundsCompleted" class="bg-grey-2">
      Reset
    </button>
  </div>
</template>

<script>
export default {
  name: 'Controls',
  computed: {
    isRaceGenerated() {
      return this.$store.state.raceSchedule.length > 0;
    },
    isRaceRunning() {
      return this.$store.state.isRaceRunning;
    },
    isPaused() {
      return this.$store.state.isPaused;
    },
    allRoundsCompleted() {
      return this.$store.getters.allRoundsCompleted;
    },
    startButtonText() {
      return this.isPaused ? 'Continue' : 'Start';
    }
  },
  methods: {
    generateRace() {
      this.$store.dispatch('generateHorses').then(() => {
        this.$store.dispatch('generateSchedule');
      });
    },
    startRace() {
      this.$store.dispatch('startRace');
    },
    pauseRace() {
      this.$store.dispatch('pauseRace');
    },
    resetRace() {
      this.$store.dispatch('resetRace');
    },
  },
};
</script>
