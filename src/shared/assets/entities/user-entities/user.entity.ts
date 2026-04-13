import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';

export enum UserType {
  SUPER_ADMIN = 'SUPER_ADMIN',
  ADMIN = 'ADMIN',
  USER = 'USER',
}

@Entity({ name: 'user' })
export class User {
  @PrimaryGeneratedColumn({ name: 'user_id' })
  userId: number;

  @Column({
    name: 'user_type',
  })
  userType: UserType;

  @Column({ name: 'password', type: 'varchar' })
  password: string;

  @Index({ unique: true })
  @Column({
    name: 'username',
    type: 'varchar',
    nullable: true,
  })
  username: string | null;

  @Index({ unique: true })
  @Column({
    name: 'email',
    type: 'varchar',
    nullable: true,
  })
  email: string | null;

  @Column({ name: 'phone', type: 'varchar', unique: true })
  phone: string;

  @Column({ name: 'first_name', type: 'varchar' })
  firstName: string;

  @Column({ name: 'last_name', type: 'varchar' })
  lastName: string;

  @Column({
    name: 'designation',
    type: 'varchar',
    nullable: true,
  })
  designation: string | null;

  @Column({
    name: 'is_active',
    type: 'boolean',
    default: true,
  })
  isActive: boolean;

  @Column({
    name: 'is_forget',
    type: 'boolean',
    default: false,
  })
  isforget: boolean;

  @Column({
    name: 'is_deleted',
    type: 'boolean',
    default: false,
  })
  isDeleted: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @Column({
    name: 'last_login_time',
    type: 'timestamptz',
    nullable: true,
  })
  lastLoginTime: Date | null;

  @Column({
    name: 'user_tokens',
    type: 'varchar',
    array: true,
    nullable: true,
  })
  userTokens: string[];
}
