<template>
  <div class="race-track">
    <h3>Race Track</h3>
    <div class="race-track-area">
      <div class="finish-line"></div>
      <div
        v-for="(horse, index) in currentHorses"
        :key="horse.id"
        class="lane"
      >
        <div class="lane-number">{{ index + 1 }}</div>
        <HorseIcon
          :progress="horse.progress"
          :isRunning="horse.isRunning"
          :speed="horse.speed"
          :color="horse.color"
        />
      </div>
    </div>

    <div v-if="currentRoundData && !isRoundCompleted" class="race-comparison current">
      <h4>Round {{ currentRoundData.round }}: {{ currentRoundData.distance }}&nbsp;m</h4>
      <div class="tables-container">
        <div class="table-wrapper before-table">
          <h5>Before Race</h5>
          <table class="participants-table">
            <thead>
            <tr>
              <th>Position</th>
              <th>Name</th>
              <th>Condition</th>
              <th>Color</th>
            </tr>
            </thead>
            <tbody>
            <tr v-for="(horseId, index) in currentRoundData.horseIds" :key="horseId">
              <td>{{ index + 1 }}</td>
              <td>{{ getHorseName(horseId) }}</td>
              <td>{{ getHorseCondition(horseId) }}</td>
              <td>
                <span
                  class="dot"
                  :style="{
                    backgroundColor: getHorseColor(horseId)
                  }"
                ></span>
              </td>
            </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

  </div>
</template>

<script>
import HorseIcon from './HorseIcon.vue';
export default {
  name: 'RaceTrack',
  components: {
    HorseIcon
  },
  computed: {
    currentRoundData() {
      const idx = this.$store.state.currentRoundIndex;
      if (idx < 0 || idx >= this.$store.state.raceSchedule.length) return null;
      return this.$store.state.raceSchedule[idx];
    },
    currentHorses() {
      if (!this.currentRoundData) return [];
      return this.currentRoundData.horseIds
        .map(id => this.$store.state.horses.find(h => h.id === id))
        .filter(h => h !== undefined);
    },
    isRoundCompleted() {
      const round = this.currentRoundData;
      return round ? round.results.length > 0 : false;
    },
    allHorses() {
      return this.$store.state.horses;
    },
  },
  methods: {
    getHorseName(id) {
      return this.allHorses.find(h => h.id === id)?.name || '';
    },
    getHorseCondition(id) {
      return this.allHorses.find(h => h.id === id)?.condition || '';
    },
    getHorseColor(id) {
      return this.allHorses.find(h => h.id === id)?.color || '#ccc';
    },
  }
};
</script>
