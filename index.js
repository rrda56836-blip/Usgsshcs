const mineflayer = require('mineflayer')

function createBot() {
    const bot = mineflayer.createBot({
        host: 'LegendaryOver.aternos.me',
        port: 27414,
        username: 'Aman_Bot',
        version: '1.21.1' // هذا الإصدار المستقر للمكتبة
    })

    bot.on('login', () => {
        console.log('Bot Status: Online inside Legendary Over!')
    })

    bot.on('end', () => {
        console.log('Bot disconnected, reconnecting...')
        setTimeout(createBot, 5000)
    })

    bot.on('error', (err) => {
        console.log('Error found: ' + err)
    })
}

createBot()

