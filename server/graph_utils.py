import networkx as nx
import numpy as np

def generate_graph_features(df):

    # --- Build Graph ---
    G = nx.Graph()

    for _, row in df.iterrows():
        G.add_edge(f"prov_{row['ProviderID']}",
                   f"bene_{row['BeneID']}")

    degree = dict(G.degree())
    clustering = nx.clustering(G)

    # --- Degree Features ---
    df["provider_degree"] = df["ProviderID"].apply(
        lambda x: degree.get(f"prov_{x}", 0)
    )

    df["patient_degree"] = df["BeneID"].apply(
        lambda x: degree.get(f"bene_{x}", 0)
    )

    df["provider_clustering"] = df["ProviderID"].apply(
        lambda x: clustering.get(f"prov_{x}", 0)
    )

    # --- Provider Aggregates ---
    provider_grp = df.groupby("ProviderID")

    df["provider_mean"] = df["ProviderID"].map(
        provider_grp["Amount"].mean()
    )

    df["provider_median"] = df["ProviderID"].map(
        provider_grp["Amount"].median()
    )

    df["provider_count"] = df["ProviderID"].map(
        provider_grp["Amount"].count()
    )

    # --- Patient Aggregates ---
    patient_grp = df.groupby("BeneID")

    df["patient_mean"] = df["BeneID"].map(
        patient_grp["Amount"].mean()
    )

    df["patient_median"] = df["BeneID"].map(
        patient_grp["Amount"].median()
    )

    df["patient_count"] = df["BeneID"].map(
        patient_grp["Amount"].count()
    )

    # --- Fraud Rate ---
    provider_fraud = df.groupby("ProviderID")["PotentialFraud"].mean()

    df["provider_fraud_rate"] = df["ProviderID"].map(provider_fraud)

    return df
