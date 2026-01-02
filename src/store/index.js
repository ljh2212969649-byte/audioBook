import { createStore } from 'vuex'
import game from './modules/game'
import audio from './modules/audio'
import settings from './modules/settings'

export default createStore({
  modules: {
    game,
    audio,
    settings
  }
})