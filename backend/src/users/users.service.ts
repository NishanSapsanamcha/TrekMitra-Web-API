import { ConflictException, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './entities/user.entity.js';
import bcrypt from 'bcryptjs';
@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModel: Model<User>){}

  async register(dto: CreateUserDto) {
    const email = dto.email.toLowerCase();

    const exists = await this.userModel.exists({ email });
    if (exists) throw new ConflictException("Naya email use garnu hola");

    const hashed = await bcrypt.hash(dto.password, 10); // 10 vaneko salt gareko ho
    const user = await this.userModel.create({
      ...
      dto, email, password: hashed });
      const { password: _pw, ...result } = user.toObject();
      return result;
  
  // create(createUserDto: CreateUserDto) {
  //   return 'This action adds a new user';
  // }

  // findAll() {
  //   return `This action returns all users`;
  // }

  // findOne(id: number) {
  //   return `This action returns a #${id} user`;
  // }

  // update(id: number, updateUserDto: UpdateUserDto) {
  //   return `This action updates a #${id} user`;
  // }

  // remove(id: number) {
  //   return `This action removes a #${id} user`;
  }
}
