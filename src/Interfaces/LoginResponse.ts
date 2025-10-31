interface LoginResponse {
    email: any;
    idUsuario: number | undefined;
    avatarUrl: string | undefined;
    nome: string | undefined;
    telefone: any;
    auth: boolean;
    token?: string; // Opcional para casos de falha
    message?: string; // Adicionado para receber a mensagem de erro
    usuario?: { // Opcional para casos de falha
        nome: string;
        id_usuario: number;
        avatarUrl?: string;
    };
}

export default LoginResponse;