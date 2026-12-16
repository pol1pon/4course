'use strict'

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    const now = new Date()

    await queryInterface.bulkInsert('Teams', [
      { name: 'Team Spirit', country: 'Russia', createdAt: now, updatedAt: now },
      { name: 'NAVI', country: 'Ukraine', createdAt: now, updatedAt: now },
      { name: 'FaZe Clan', country: 'USA', createdAt: now, updatedAt: now },
    ])

    const teams = await queryInterface.sequelize.query(
      'SELECT id, name FROM Teams;',
      { type: queryInterface.sequelize.QueryTypes.SELECT }
    )

    const spirit = teams.find((t) => t.name === 'Team Spirit')
    const navi = teams.find((t) => t.name === 'NAVI')
    const faze = teams.find((t) => t.name === 'FaZe Clan')

    await queryInterface.bulkInsert('Players', [
      { nickname: 'donk', teamId: spirit.id, createdAt: now, updatedAt: now },
      { nickname: 'sh1ro', teamId: spirit.id, createdAt: now, updatedAt: now },
      { nickname: 'b1t', teamId: navi.id, createdAt: now, updatedAt: now },
      { nickname: 'jL', teamId: navi.id, createdAt: now, updatedAt: now },
      { nickname: 'ropz', teamId: faze.id, createdAt: now, updatedAt: now },
    ])
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('Players', null, {})
    await queryInterface.bulkDelete('Teams', null, {})
  },
}
