<template>
  <table>
    <thead>
    <tr>
      <th v-for="col in columns" :key="col.key">
        {{ col.label }}
      </th>
    </tr>
    </thead>
    <tbody>
    <tr v-for="(row, idx) in data" :key="row.id || idx">
      <td v-for="col in columns" :key="col.key">
        <span
          v-if="col.key === 'color'"
          class="dot"
          :style="{ backgroundColor: row[col.key] }"
        />
        <span v-else>
          {{ row[col.key] }}
        </span>
      </td>
    </tr>
    </tbody>
  </table>
</template>

<script>
export default {
  name: "Table",
  props: {
    data: {
      type: Array,
      default: () => [],
      required: true
    },
    columns: {
      type: Array,
      default: () => [],
      required: true
    }
  }
};
</script>
