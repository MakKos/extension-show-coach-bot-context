(async function(codioIDE, window) {
  codioIDE.coachBot.register("showContext", "Show CoachBot context", onButtonPress)
  async function onButtonPress() {
    const context = await codioIDE.coachBot.getContext()
    await codioIDE.coachBot.write("Test 1634")
    await codioIDE.coachBot.write("Test1\nTest2")
    await codioIDE.coachBot.write(JSON.stringify(context))
    await codioIDE.coachBot.showMenu()
  }
})(window.codioIDE, window)
