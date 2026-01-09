import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import {JwtService} from'@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor (private jwtService :JwtService){}
    private users:any[]=[];
    async signup(body:any){
        const hashed = await bcrypt.hash(body.password, 10);

        const user={
            email:body.email,
            password:hashed,
        };
        this.users.push(user);
        return{
            message:'user registered',
        }

    }
    async login(body:any){
        const user=this.users.find(u=>u.email===body.email);
        if(!user){
            return {
                message:'user not found',
            }
        }

        const match=await bcrypt.compare(body.password, user.password);
        if(!match){
            return{
                message:'password mismatch',
            }
        }
        const token=this.jwtService.sign({email:user.email});
        return{
            token:token,
        }

    }
}
