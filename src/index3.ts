function getData<T>(items:T[]):T[] {
    return new Array<T>().concat(items);
}   
interface IUser{   
    id:(number),
    name:(string),
    email:(string),
    isActive:(boolean)

}
interface IProduct{
    id:(number),
    name:(string),
    price:(number)
}
console.log(getData<string>(["tobias","joao","maria"]))
console.log(getData<number>([1,2,3,4,5]))
console.log(getData<IUser>([{
    id: 1,
    name: "Tobias",
    email: "tobias@example.com",
    isActive: true
},{
    id: 2,
    name: "João",
    email: "joao@example.com",
    isActive: false
}]))
function getByID<T extends {id:number}>(items:T[], id:number):T | undefined {
    return items.find(item => item.id === id);
}
console.log(getByID<IUser>([{
    id: 1,
    name: "Tobias",
    email: " asda",
    isActive: true
    },{id: 2, name: "João", email: "joao@example.com", isActive: false }],1))
console.log(getByID<IProduct>([{
    id: 1,
    name: "camisa",
    price: 44.99
    },{id: 2, name: "Calça", price: 79.99 }],1))