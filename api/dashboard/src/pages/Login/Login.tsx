import { useNavigate } from "react-router-dom"
import { useCreateToken } from "../../utils/queries";
import { useState } from "react";
import { styled } from "styled-components";


const Login = () => {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const mutation = useCreateToken();
    const navigate = useNavigate();

    const handleSubmit = (e: React.SyntheticEvent) => {
        e.preventDefault();

        mutation.mutate(
            {
                username,
                password,
            },
            {
                onSuccess: (data) => {
                    localStorage.setItem("token", data.access_token);
                    navigate("/home");
                },
                onError: (error) => {
                console.error("Login error:", error);
                },
            }
            
        );
    }

    return (

        <LoginPage className="page">

            <LoginForm onSubmit={handleSubmit}>
            <LoginInput
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Username"
            />

            <LoginInput
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
            />

            <LoginButton type="submit" disabled={mutation.isPending}>
                {mutation.isPending ? "Logging in..." : "Login"}
            </LoginButton>

            {mutation.isError && (
                <div>
                    {mutation.error instanceof Error ? mutation.error.message : "Login failed"}
                </div>
            )}
            </LoginForm>
        </LoginPage>
  )
};
export default Login

const LoginPage = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: 600px;
`;

const LoginForm = styled.form`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    background: #c9c9c9;
    border-radius: 10px;
    padding: 20px;
`;

const LoginInput = styled.input`
    margin: 5px;
`;

const LoginButton = styled.button`
    margin: 10px;

    @media screen and (max-width: 960px){
        width: 90%;
    }
`;