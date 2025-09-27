import BaseSchema from '@ioc:Adonis/Lucid/Schema'

export default class RoomStudents extends BaseSchema {
  protected tableName = 'room_students'

  public async up () {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')
      
      // relacionamento com room
      table
        .integer('room_id')
        .unsigned()
        .references('id')
        .inTable('rooms')
        .onDelete('CASCADE')

      // relacionamento com student
      table
        .integer('student_id')
        .unsigned()
        .references('id')
        .inTable('students')
        .onDelete('CASCADE')

      // RN03: aluno não pode estar duplicado na mesma sala
      table.unique(['room_id', 'student_id'])

      table.timestamp('created_at', { useTz: true })
      table.timestamp('updated_at', { useTz: true })
    })
  }

  public async down () {
    this.schema.dropTable(this.tableName)
  }
}
