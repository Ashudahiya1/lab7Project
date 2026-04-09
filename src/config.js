const CONFIG = {
  hfToken: import.meta.env.VITE_HF_TOKEN,
  textModel: "mistralai/Mistral-7B-Instruct-v0.3",
  imageModel: "stabilityai/stable-diffusion-xl-base-1.0",
  maxNewTokens: 500,
  temperature: 0.7,
};

export default CONFIG;
