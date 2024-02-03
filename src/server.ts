function login(username: string): string {
    const user = {
        name: 'Deepak',
    };
    const name = user['name'];
    return username + name;
}

login('oyecoder');
