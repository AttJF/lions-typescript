interface IUser{   
    id:(number),
    name:(string),
    email:(string),
    isActive:(boolean)

}

interface IProduct{
    id:(number),
    name:(string),
    price:(number),
    isStock:(boolean)
    categories:(Array<string>)
}

enum UserRole{
    ADMIN,
    GUEST
}

interface IAdminUser extends IUser{ 
    role:UserRole.ADMIN
}

const adminUser:IAdminUser={
    id:1,
    name:"tobias",
    email:"asdad",
    isActive:true,
    role:UserRole.ADMIN
}

const product:IProduct={
    id:1,
    name:"camisa",
    price:44.99,
    isStock:true,
    categories:["roupa","masculina"]
}

const user:IUser={
    id:2,
    name:"joao",
    email:"asdad",
    isActive:true
}   

function getUserInfo(user:IUser):string{
    return `o usuario ${user.name} tem o email ${user.email}`
}

function getProductInfo(product:IProduct):string{
    return `o produto ${product.name} custa ${product.price} e está em estoque? ${product.isStock}`
}

console.log(getUserInfo(user))
console.log(getProductInfo(product))