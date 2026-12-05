<script lang="ts">
  const {data} = $props()
  const task = $state(data.task);
  console.log(task)
</script>



<h1>{task.name}</h1>
<h1>{task.time}</h1>
