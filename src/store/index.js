import Vuex from 'vuex';
import { nextTick } from 'vue'

export default new Vuex.Store({
  state: {
    horses: [],
    raceSchedule: [],
    currentRoundIndex: 0,
    isRaceRunning: false,
    isPaused: false,
    roundDistances: [1200, 1400, 1600, 1800, 2000, 2200],
  },

  mutations: {
    SET_HORSES(state, horses) {
      state.horses = horses;
    },

    GENERATE_SCHEDULE(state) {
      const allHorseIds = state.horses.map(h => h.id);
      const schedule = [];

      for (let i = 0; i < 6; i++) {
        const roundHorses = shuffleArray([...allHorseIds]).slice(0, 10);
        schedule.push({
          round: i + 1,
          distance: state.roundDistances[i],
          horseIds: roundHorses,
          results: [],
        });
      }

      state.raceSchedule = schedule;
      state.currentRoundIndex = 0;
    },

    START_RACE(state) {
      state.isRaceRunning = true;
      state.isPaused = false;
      const currentRound = state.raceSchedule[state.currentRoundIndex];
      currentRound.horseIds.forEach(id => {
        const horse = state.horses.find(h => h.id === id);
        if (horse) {
          horse.progress = 0;
          horse.isRunning = true;
          horse.speed = 2 - (horse.condition / 100) * 0.8;
        }
      });
    },

    STOP_RACE(state) {
      state.isRaceRunning = false;
    },

    PAUSE_RACE(state) {
      state.isRaceRunning = false;
      state.isPaused = true;
    },

    SET_ROUND_RESULTS(state, { roundIndex, results }) {
      const round = state.raceSchedule[roundIndex];
      if (!round) return;
      round.results = results;

      round.horseIds.forEach(id => {
        const horse = state.horses.find(h => h.id === id);
        if (horse) {
          horse.progress = 100;
          horse.isRunning = false;
        }
      });
    },

    SET_HORSE_PROGRESS(state, { horseId, progress }) {
      const horse = state.horses.find(h => h.id === horseId);
      if (horse) horse.progress = progress;
    },

    RESET_HORSES_PROGRESS(state) {
      state.horses.forEach(h => (h.progress = 0));
    },

    NEXT_ROUND(state) {
      if (state.currentRoundIndex < state.raceSchedule.length - 1) {
        state.currentRoundIndex += 1;
      }
    },

    RESET_RACE(state) {
      state.currentRoundIndex = 0;
      state.isRaceRunning = false;
      state.isPaused = false;
      state.raceSchedule = [];
      state.horses.forEach(h => (h.progress = 0));
    },
  },

  actions: {
    generateHorses({ commit }) {
      const horses = Array.from({ length: 20 }, (_, i) => ({
        id: i + 1,
        name: `Horse ${i + 1}`,
        color: getRandomColor(),
        condition: Math.floor(Math.random() * 100) + 1,
        progress: 0,
      }));

      commit('SET_HORSES', horses);
    },

    generateSchedule({ commit, state }) {
      if (state.horses.length === 0) return;
      commit('GENERATE_SCHEDULE');
    },

    async startRace({ commit, state }) {
      if (state.raceSchedule.length === 0 || state.isRaceRunning) return;

      commit('START_RACE');

      for (let i = state.currentRoundIndex; i < state.raceSchedule.length; i++) {
        const currentRound = state.raceSchedule[i];

        await new Promise(res => setTimeout(res, 1200));

        commit('RESET_HORSES_PROGRESS');
        await nextTick();

        const horsesInRace = state.horses.filter(h =>
          currentRound.horseIds.includes(h.id)
        );

        if (!state.isRaceRunning) break;

        horsesInRace.forEach(horse => {
          const speed = 2 - (horse.condition / 100) * 0.8;
          horse.isRunning = true;
          horse.speed = speed;
          setTimeout(() => {
            commit('SET_HORSE_PROGRESS', { horseId: horse.id, progress: 100 });
          }, 50);
        });

        const slowestHorseTime = Math.max(
          ...horsesInRace.map(h => 2 - (h.condition / 100) * 0.8)
        );
        await new Promise(res => setTimeout(res, slowestHorseTime * 1000 + 100));

        const results = horsesInRace
          .map(h => ({ ...h, finishTime: 2 - (h.condition / 100) * 0.8 }))
          .sort((a, b) => a.finishTime - b.finishTime)
          .map((h, index) => ({
            place: index + 1,
            id: h.id,
            name: h.name,
            color: h.color,
            condition: h.condition,
          }));

        commit('SET_ROUND_RESULTS', { roundIndex: i, results });

        await new Promise(res => setTimeout(res, 1200));

        commit('RESET_HORSES_PROGRESS');
        await nextTick();

        commit('NEXT_ROUND');

        if (!state.isRaceRunning) break;
      }

      commit('STOP_RACE');
    },

    stopRace({ commit }) {
      commit('STOP_RACE');
    },

    pauseRace({ commit }) {
      commit('PAUSE_RACE');
    },

    resetRace({ commit }) {
      commit('RESET_RACE');
    },
  },

  getters: {
    currentRoundData: state => {
      if (
        state.currentRoundIndex === 0 ||
        state.currentRoundIndex >= state.raceSchedule.length
      )
        return null;
      return state.raceSchedule[state.currentRoundIndex];
    },
    horsesInCurrentRace: (state, getters) => {
      const round = getters.currentRoundData;
      if (!round) return [];
      return state.horses.filter(h => round.horseIds.includes(h.id));
    },
    allRoundsCompleted: state => {
      return (
        state.raceSchedule.length > 0 &&
        state.raceSchedule.every(round => round.results.length > 0)
      );
    },
  },
});

function getRandomColor() {
  const letters = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}
