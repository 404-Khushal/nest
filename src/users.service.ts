import { Injectable } from "@nestjs/common";
import { CreateUserDto } from "./create-user.dto";



@Injectable()
export class UsersService{
    private users:CreateUserDto[]=[];

    getUsers(){
        return this.users;
    }

    getUserByID(name:string){
        return this.users.find(u=>u.name===name);
    }

    createUser(user:CreateUserDto){
        this.users.push(user);
        return user;
    }
}