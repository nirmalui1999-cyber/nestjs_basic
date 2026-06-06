import { Injectable } from '@nestjs/common';
import { userDTO } from './dto/user.dto';

@Injectable()
export class UsersService {
    users = [{
        id: 1,
        name: 'nirmal'
    }, {
        id: 2,
        name: 'selvarani'
    },
    {
        id: 3,
        name: 'raj'
    }
    ]
    getAllUsers() {
        return this.users
    }
    getById(id: any) {
        return this.users.find(x => x.id === id)
    }

    DeleteUser(id: any) {
        this.users = this.users.filter(x => x.id !== id);
        return 'User is deleted successfully'
    }

    newUser(user: userDTO) {
        this.users.push(user)
        return {
            message: 'New user created successfully',
            data: user
        }
    }

    updateUser(id: any, update: any) {
        const user = this.users.find(x => x.id === id)
        if (!user) {
            return 'User is not found'
        }
        Object.assign(user, update)
        return 'user is updated successfully'
    }
}
