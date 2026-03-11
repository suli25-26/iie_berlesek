import { DataTypes } from 'sequelize'
import sequelize from '../database/database.js'

const Berles = sequelize.define('berlesek', {
    uid: { type: DataTypes.INTEGER,  allowNull: false  },
    paintingId: { type: DataTypes.INTEGER, allowNull: false },
    startDate: { type: DataTypes.DATE, allowNull: false },
    endDate: { type: DataTypes.DATE, allowNull: false },
    dailyPrice: { type: DataTypes.INTEGER, allowNull: false },
    totalPrice: {
        type: DataTypes.VIRTUAL,
        get() {
            const start = new Date(this.startDate)
            const end = new Date(this.endDate)
            const diffDate = end - start
            const diffDays = Math.ceil( diffDate / (1000 * 60 * 60 * 24)  )
            return this.dailyPrice * (diffDays + 1)
        }
    }
}, {
    timestamps: true,
    freezeTableName: true
})

export default Berles
