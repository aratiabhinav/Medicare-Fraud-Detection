def build_graph(df):
    # COPY SAME CODE from notebook
    return graph


def get_gnn_features(graph):
    with torch.no_grad():
        return gnn_model(graph.x, graph.edge_index).numpy()