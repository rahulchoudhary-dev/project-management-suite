"use strict";
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("favorite_feeds", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },

      userId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: "Users", key: "id" },
        onDelete: "CASCADE",
      },

      feedId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: "daily_feeds", key: "id" },
        onDelete: "CASCADE",
      },

      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal("NOW()"),
      },

      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal("NOW()"),
      },
    });

    await queryInterface.addConstraint("favorite_feeds", {
      fields: ["userId", "feedId"],
      type: "unique",
      name: "unique_user_favorite_feed",
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable("favorite_feeds");
  },
};
