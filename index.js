require('dotenv').config()
const express = require('express');
const app = express();
const cors = require('cors');
const { GoogleGenAI } = require('@google/genai');
const PORT = process.env.PORT;

const ai = new GoogleGenAI({});

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    return res.send('Server working properly');
});

app.get('/solution', async (req, res) => {
    try {
        console.log(req.query);
        const { calculation } = req.query;
        console.log(calculation);
        if (calculation) {
            console.log('calculation available');
            const response = await ai.models.generateContent({
                model: "gemini-2.5-flash",
                contents: `Calculate ${calculation} and give step by step solution (without latex operation)`,
            });
            console.log(response);
            if (response) {
                return res.status(200).send({
                    'message': 'Successfully get solution',
                    'solution': response.text
                });
            }
            throw new Error('Failed to get solution');
        }
    } catch (error) {
        console.log(error);
        return res.status(404).send(error.message);
    }
});

app.listen(PORT, () => {
    console.log("server has been started at port " + PORT);
});