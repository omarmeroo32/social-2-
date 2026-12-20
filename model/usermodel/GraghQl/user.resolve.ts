


const user = [{
    name: "omar",
    age: 23
}]

class UserREsolver {

    sehello() {

        return user

    }

    Number(_: any, args: any) {
        return `hello ${args.name} and ${args.age} to gather`
    }

    nanoomar() {
        return 10
    }



}



export default new UserREsolver()