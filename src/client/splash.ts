// Gönderide görünen açılış ekranı: "Oyna" düğmesi oyunu (game.html) genişletilmiş modda açar.
import {requestExpandedMode} from '@devvit/web/client'

const startBtn = document.getElementById('start-btn')

startBtn?.addEventListener('click', (event) => {
  requestExpandedMode(event, 'game', {title: 'Clockwork Extinction'})
})
