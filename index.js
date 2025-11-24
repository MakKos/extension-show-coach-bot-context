(async function(codioIDE, window) {

  const systemPrompt = "You must answer concisely and to the point"
  codioIDE.coachBot.register("iNeedHelpButton", "Show CoachBot context", onButtonPress)
  async function onButtonPress() {
    const context = await codioIDE.coachBot.getContext()
    await codioIDE.coachBot.write("Test 1634")
    await codioIDE.coachBot.write("Test1\nTest2")
    await codioIDE.coachBot.write(JSON.stringify())
  }
})(window.codioIDE, window)
