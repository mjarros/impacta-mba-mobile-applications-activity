import AsyncStorage from '@react-native-async-storage/async-storage';

import { User } from '../models/user';

const LIST_KEY = 'user@LIST_KEY';

const DEFAULT_USER: User = {
    id: '1',
    name: 'Administrador',
    login: 'admin',
    password: 'admin',
};

export async function getUsers() {
    const json = await AsyncStorage.getItem(LIST_KEY);
    if (json) {
        return JSON.parse(json) as User[];
    }

    await AsyncStorage.setItem(LIST_KEY, JSON.stringify([DEFAULT_USER]));
    return [DEFAULT_USER];
}

export async function getUser(id: string) {
    const list = await getUsers();
    return list.find(u => u.id === id);
}

export async function existsLogin(login: string, ignoreId?: string) {
    const list = await getUsers();
    return list.some(u => u.login === login && u.id !== ignoreId);
}

export async function authenticate(login: string, password: string) {
    const list = await getUsers();
    return list.find(u => u.login === login && u.password === password);
}

export async function save(user: Omit<User, 'id'> & { id?: string }) {
    const list = await getUsers();

    const saved = user.id ? list.find(u => u.id === user.id) : undefined;
    if (saved) {
        saved.name = user.name;
        saved.login = user.login;
        saved.password = user.password;
    } else {
        list.push({ ...user, id: Date.now().toString() });
    }

    await AsyncStorage.setItem(LIST_KEY, JSON.stringify(list));
}
