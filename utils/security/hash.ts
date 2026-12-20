

import { compare, hash } from "bcryptjs";



export const hasingpassword = async (password: string) => {
    const genaratpasswrod = await hash(password, 10)
    return genaratpasswrod
}


export const comparepasswrod = async (password: string, hashedpassword: string) => {
    let genartedpassword = await compare(password, hashedpassword)
    return genartedpassword
}