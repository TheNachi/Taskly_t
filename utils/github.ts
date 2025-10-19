import axios from "axios";

export type User = {
    name: string;
    bio: string;
}


export async function getUser(username: string): Promise<User> {
    const url = `https://api.github.com/users/${username}`
    const { data } = await axios.get<User>(url);
    return { name: data.name, bio: data.bio}
}



// export async function getUser(username: string): Promise<User | null> {
//     try {
//         const response = await fetch(`https://api.github.com/users/${username}`);
//         if (!response.ok) {
//             return null;
//         }
//         const data = await response.json();
//         return {
//             name: data.name,
//             bio: data.bio,
//         };
//     } catch {
//         console.log("Api Error")
//         return null
//     }   
// }