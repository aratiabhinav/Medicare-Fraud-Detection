import torch

cnn_model = ...
transformer_model = ...

def get_cnn_transformer_features(df):
    X = torch.tensor(df.values, dtype=torch.float32)

    with torch.no_grad():
        cnn_out = cnn_model(X)
        transformer_out = transformer_model(cnn_out)

    return transformer_out.numpy()