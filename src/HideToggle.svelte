<script lang="ts">
  let hide = $state(false)

  function hideToggle(e: MouseEvent) {
    hide = !hide
    const el = e.currentTarget as HTMLElement
    const parentEl = el.parentElement

    if (hide) {
      parentEl?.classList.add("web-only", "text-gray-300")
    } else {
      parentEl?.classList.remove("web-only", "text-gray-300")
    }
  }
</script>

<button class="hide-toggle web-only" onclick={hideToggle}
  >{hide ? "[Show]" : "[Hide]"}</button
>

<style lang="postcss">
  @reference "./app.css";

  .hide-toggle {
    @apply text-gray-700 underline;
  }
</style>
