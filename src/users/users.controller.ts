import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { UsersService } from './users.service';
import { userDTO } from './dto/user.dto';

@Controller('users')
export class UsersController {
    constructor(private userServ: UsersService) { }

    @Get()
    getAllUser() {
        return this.userServ.getAllUsers()
    }

    @Get(':id')
    getById(@Param('id', ParseIntPipe) id: any) {
        return this.userServ.getById(id)
    }

    @Post()
    newUser(@Body() user: userDTO) {
        return this.userServ.newUser(user)
    }

    @Delete(':id')
    deleteUser(@Param('id', ParseIntPipe) id: any) {
        return this.userServ.DeleteUser(id)
    }

    @Patch(':id')
    updateUser(@Param('id', ParseIntPipe) id: any, @Body() update: any) {
        return this.userServ.updateUser(id, update)
    }

}
