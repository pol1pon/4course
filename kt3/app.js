const express = require('express')
const { sequelize, Team, Player } = require('./models')

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.json())

app.get('/teams', async (req, res) => {
  try {
    const teams = await Team.findAll()
    res.json(teams)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

app.get('/teams/search', async (req, res) => {
  try {
    const { name } = req.query
    if (!name) {
      return res.status(400).json({ error: 'Query parameter "name" is required' })
    }

    const team = await Team.findOne({
      where: { name },
      include: { model: Player, as: 'players' },
    })

    if (!team) {
      return res.status(404).json({ error: 'Team not found' })
    }

    res.json(team)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

app.get('/teams/:id/players', async (req, res) => {
  try {
    const team = await Team.findByPk(req.params.id, {
      include: { model: Player, as: 'players' },
    })

    if (!team) {
      return res.status(404).json({ error: 'Team not found' })
    }

    res.json(team)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

app.post('/teams', async (req, res) => {
  try {
    const { name, country } = req.body
    const team = await Team.create({ name, country })
    res.status(201).json(team)
  } catch (err) {
    if (err.name === 'SequelizeUniqueConstraintError') {
      return res.status(409).json({ error: 'Team with this name already exists' })
    }
    if (err.name === 'SequelizeValidationError') {
      return res.status(400).json({ error: err.message })
    }
    res.status(500).json({ error: err.message })
  }
})

app.get('/players', async (req, res) => {
  try {
    const players = await Player.findAll({
      include: { model: Team, as: 'team' },
    })
    res.json(players)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

app.post('/teams/:id/players', async (req, res) => {
  try {
    const team = await Team.findByPk(req.params.id)
    if (!team) {
      return res.status(404).json({ error: 'Team not found' })
    }

    const { nickname } = req.body
    if (!nickname) {
      return res.status(400).json({ error: 'Field "nickname" is required' })
    }

    const player = await Player.create({
      nickname,
      teamId: team.id,
    })

    res.status(201).json(player)
  } catch (err) {
    if (err.name === 'SequelizeUniqueConstraintError') {
      return res.status(409).json({ error: 'Player with this nickname already exists' })
    }
    if (err.name === 'SequelizeValidationError') {
      return res.status(400).json({ error: err.message })
    }
    res.status(500).json({ error: err.message })
  }
})

app.post('/players', async (req, res) => {
  try {
    const { nickname, teamId } = req.body
    if (!nickname || !teamId) {
      return res.status(400).json({ error: 'Fields "nickname" and "teamId" are required' })
    }

    const team = await Team.findByPk(teamId)
    if (!team) {
      return res.status(404).json({ error: 'Team not found' })
    }

    const player = await Player.create({ nickname, teamId })
    res.status(201).json(player)
  } catch (err) {
    if (err.name === 'SequelizeUniqueConstraintError') {
      return res.status(409).json({ error: 'Player with this nickname already exists' })
    }
    if (err.name === 'SequelizeValidationError') {
      return res.status(400).json({ error: err.message })
    }
    res.status(500).json({ error: err.message })
  }
})

async function start() {
  try {
    await sequelize.authenticate()
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`)
    })
  } catch (err) {
    console.error('Unable to start server:', err)
    process.exit(1)
  }
}

start()
