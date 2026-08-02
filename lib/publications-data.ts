export interface Publication {
    title: string;
    authorRole: string;
    venue: string;
    doi: string;
    description: string;
}

export const publications: Publication[] = [
    {
        title: "AI-Based Aerial Systems for Wildfire Detection and Monitoring",
        authorRole: "Second Author",
        venue: "Journal of Intelligent & Fuzzy Systems",
        doi: "10.1177/18758967261457263",
        description:
            "Conducted a comprehensive survey of AI-enabled UAV systems for wildfire detection, evaluating YOLO, CNN, and Transformer-based computer vision models, edge AI architectures, sensor fusion strategies, and real-time inference techniques for resource-constrained environments."
    },
    {
        title: "Efficient Decision-Making: Deep Q-Networks for Reinforcement Learning",
        authorRole: "Third Author",
        venue: "Proceedings of the International Conference on Computational Mathematics and Applications (ICCMA 2025), Springer LNNS Vol. 1520",
        doi: "10.1007/978-981-96-8987-3_32",
        description:
            "Benchmarked Deep Q-Networks vs Monte Carlo methods in Gazebo reinforcement learning environments, evaluating convergence, rewards, and policy stability for autonomous navigation and sequential decision-making tasks."
    }
];
