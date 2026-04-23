import torch
import numpy as np

def extract_embeddings(model, X_scaled, device):

    model.eval()

    with torch.no_grad():
        X_tensor = torch.tensor(X_scaled,
                                dtype=torch.float32).to(device)

        embeddings = model(X_tensor,
                           return_embedding=True)

    return embeddings.cpu().numpy()
