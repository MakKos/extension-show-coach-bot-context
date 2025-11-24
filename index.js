(async function(codioIDE, window) {
  codioIDE.coachBot.register("showContext", "Show CoachBot context", onButtonPress)
  async function onButtonPress() {
    const context = await codioIDE.coachBot.getContext()
    await codioIDE.coachBot.write("Context:")
    await codioIDE.coachBot.write(JSON.stringify(context))
    await codioIDE.coachBot.showMenu()
  }
})(window.codioIDE, window)
