<template>
  <div class="results-table">
    <h3 class="mb-2.5">Results</h3>

    <div v-if="completedRounds.length === 0 && !currentRoundData" class="no-results">
      <p>Results will appear after races are completed</p>
    </div>

    <div class="results-section whitespace-nowrap overflow-y-scroll">
      <div
        v-for="round in completedRounds"
        :key="round.round"
        class="race-comparison completed"
      >
        <h4>Round {{ round.round }}: {{ round.distance }}&nbsp;m</h4>

        <div class="tables-container flex-col sm:flex-row">
          <div class="table-wrapper before-table">
            <h5>Before Race</h5>
            <Table
              class="participants-table"
              :columns="beforeColumns"
              :data="getBeforeRaceData(round)"
            />
          </div>

          <div class="table-wrapper after-table">
            <h5>After Race</h5>
            <Table
              :data="round.results"
              :columns="afterColumns"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Table from '@/components/Table.vue'

export default {
  name: 'ResultsTable',
  components: { Table },
  computed: {
    isRaceRunning() {
      return this.$store.state.isRaceRunning;
    },

    completedRounds() {
      return this.$store.state.raceSchedule.filter(round =>
        round.results && round.results.length > 0
      );
    },

    currentRoundData() {
      const idx = this.$store.state.currentRoundIndex;
      if (idx < 0 || idx >= this.$store.state.raceSchedule.length) return null;
      return this.$store.state.raceSchedule[idx];
    },

    allHorses() {
      return this.$store.state.horses;
    },

    beforeColumns() {
      return [
        { key: "position", label: "Position" },
        { key: "name", label: "Name" },
        { key: "condition", label: "Condition" },
        { key: "color", label: "Color" }
      ];
    },

    afterColumns() {
      return [
        { key: "place", label: "Place" },
        { key: "name", label: "Name" },
        { key: "condition", label: "Condition" },
        { key: "color", label: "Color" }
      ];
    }
  },
  methods: {
    getBeforeRaceData(round) {
      return round.horseIds.map((id, index) => {
        const horse = this.allHorses.find(h => h.id === id);
        return {
          position: index + 1,
          name: horse?.name || "",
          condition: horse?.condition || "",
          color: horse?.color || "#ccc"
        };
      });
    }
  },
};
</script>
