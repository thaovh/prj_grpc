import {
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  VersionColumn,
  Column,
  DeleteDateColumn,
} from 'typeorm';

/**
 * Base Entity với các fields chung cho tất cả entities
 * Tuân thủ Oracle 12c naming constraints (<= 32 chars cho column names)
 */
export abstract class BaseEntity {
  @PrimaryGeneratedColumn('uuid', { name: 'ID' })
  id: string;

  @Column({ 
    type: 'timestamp', 
    name: 'CREATED_AT', // 10 chars - OK
    nullable: false,
    default: () => 'SYSTIMESTAMP'
  })
  createdAt: Date;

  @Column({ 
    type: 'timestamp', 
    name: 'UPDATED_AT', // 10 chars - OK
    nullable: false,
    default: () => 'SYSTIMESTAMP'
  })
  updatedAt: Date;

  @Column({ 
    type: 'timestamp', 
    name: 'DELETED_AT', // 10 chars - OK
    nullable: true,
    default: null
  })
  deletedAt: Date | null;

  // Temporarily comment out VersionColumn to debug NJS-044 error
  // @VersionColumn({ 
  //   name: 'VERSION', // 7 chars - OK
  //   // Let TypeORM handle the default
  // })
  // version: number;
  
  @Column({ 
    type: 'number', 
    precision: 10,
    scale: 0,
    name: 'VERSION', // 7 chars - OK
    default: 1,
    nullable: false
  })
  version: number;

  @Column({ 
    type: 'varchar2', 
    length: 36, // UUID length
    name: 'CREATED_BY', // 10 chars - OK
    nullable: true,
    default: null,
    comment: 'User ID who created the record' 
  })
  createdBy: string | null;

  @Column({ 
    type: 'varchar2', 
    length: 36, // UUID length
    name: 'UPDATED_BY', // 10 chars - OK
    nullable: true,
    default: null,
    comment: 'User ID who last updated the record' 
  })
  updatedBy: string | null;

  @Column({ 
    type: 'number', 
    precision: 1,
    scale: 0,
    name: 'IS_ACTIVE', // 9 chars - OK
    default: () => 1, // Use function for Oracle compatibility
    comment: 'Active flag: 1 = active, 0 = inactive' 
  })
  isActive: number; // Oracle: use number(1,0) for boolean
}

