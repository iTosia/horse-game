<template>
  <header class="header">
    <h1>Horse Game</h1>
    <Controls />
  </header>

  <main class="main">
    <HorseList />
    <div class="race-track-screen">
      <RaceTrack />
      <div class="results-container">
        <ResultsTable />
      </div>
    </div>
  </main>
</template>

<script>
import HorseList from './components/HorseList.vue';
import RaceTrack from './components/RaceTrack.vue';
import ResultsTable from './components/ResultsTable.vue';
import Controls from './components/Controls.vue';

export default {
  name: 'App',
  components: {
    HorseList,
    RaceTrack,
    ResultsTable,
    Controls,
  },
};
</script>
