import torch
import torch.nn as nn

class CNNTransformer(nn.Module):
    def __init__(self, n_features, emb_dim=128, n_heads=4, n_layers=2, dropout=0.1):
        super().__init__()

        self.conv1 = nn.Conv1d(1, 16, 3, padding=1)
        self.conv2 = nn.Conv1d(16, 32, 3, padding=1)

        self.input_proj = nn.Linear(32, emb_dim)

        encoder_layer = nn.TransformerEncoderLayer(
            d_model=emb_dim,
            nhead=n_heads,
            dropout=dropout,
            batch_first=True
        )

        self.transformer = nn.TransformerEncoder(encoder_layer, n_layers)

        # 🔴 EXACT SAME CLASSIFIER STRUCTURE
        self.classifier = nn.Sequential(
            nn.Linear(emb_dim, 64),
            nn.ReLU(),
            nn.Dropout(dropout),
            nn.Linear(64, 1)
        )

    def forward(self, x, return_embedding=False):

        x = x.unsqueeze(1)
        x = torch.relu(self.conv1(x))
        x = torch.relu(self.conv2(x))

        x = x.permute(0, 2, 1)
        x = self.input_proj(x)

        x = self.transformer(x)
        x = x.mean(dim=1)

        if return_embedding:
            return x  # embedding BEFORE classifier

        return torch.sigmoid(self.classifier(x))
