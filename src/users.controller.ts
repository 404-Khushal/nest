import { Body, Controller,Get, Param, Post } from "@nestjs/common";
import { get } from "http";
import { UsersService } from "./users.service";
import { CreateUserDto } from "./create-user.dto";

@Controller('users')
export class UsersController{

    constructor(private readonly usersService: UsersService){}
    @Get()
    getUsers(){
       return{
        success:true,
        data:this.usersService.getUsers(),
       } ;
    }

    @Get(':id')
    getUserByID(@Param('id') id:string){
        return this.usersService.getUserByID(id);
    }

    @Post()
    createUser(@Body() body:CreateUserDto){
        const user= this.usersService.createUser(body);
        return {
            success:true,
            data:user,
        };
    }
    
}