import { IsNotEmpty, IsNumber, IsString } from "class-validator"

export class userDTO {

    @IsNumber()
    id: number;

    @IsString()
    @IsNotEmpty({ message: "Name is requried" })
    name: string
}