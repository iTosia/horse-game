<template>
  <div class="horse-list">
    <h3>Horse List (1-20)</h3>
    <Table
      class="horse-table"
      :data="horses"
      :columns="columns"
    />
  </div>
</template>

<script>
import Table from "./Table.vue";

export default {
  name: 'HorseList',
  components: { Table, },
  data() {
    return {
      columns: [
        { key: "id", label: "ID" },
        { key: "name", label: "Name" },
        { key: "condition", label: "Condition" },
        { key: "color", label: "Color" }
      ]
    }
  },
  computed: {
    horses() {
      return this.$store.state.horses;
    }
  },
};
</script>
