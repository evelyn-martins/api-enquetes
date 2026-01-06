import express from 'express';
import userRouter from './interfaces/routes/user-routes.js';
import pollRouter from './interfaces/routes/poll-routes.js';
import authRouter from './interfaces/routes/auth-router.js';

const app = express();
     
app.use(express.json());

app.use('/users', userRouter);
app.use('/polls', pollRouter);
app.use('/auth', authRouter);

app.get('/', (req, res) => {
    return res.status(200).send("WEBII");
});

app.listen(3000, () => {
    console.log("Escutando na porta 3000");
});