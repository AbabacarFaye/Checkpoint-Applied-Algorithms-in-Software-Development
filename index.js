const graph = {
  A: { B: 4, C: 2 },
  B: { A: 4, C: 5, D: 10 },
  C: { A: 2, B: 5, D: 3 },
  D: { B: 10, C: 3 }
};
function dijkstra(graph, start) {

  const distances = {};
  const visited = new Set();

  // Initialiser toutes les distances à Infinity
  for (let vertex in graph) {
    distances[vertex] = Infinity;
  }

  // Distance du point de départ = 0
  distances[start] = 0;

  while (visited.size < Object.keys(graph).length) {

    // Trouver le sommet non visité avec la plus petite distance
    let closestVertex = null;

    for (let vertex in distances) {
      if (!visited.has(vertex)) {
        if (closestVertex === null || distances[vertex] < distances[closestVertex]) {
          closestVertex = vertex;
        }
      }
    }

    // Marquer comme visité
    visited.add(closestVertex);

    // Mettre à jour les distances des voisins
    let neighbors = graph[closestVertex];

    for (let neighbor in neighbors) {
      let newDistance = distances[closestVertex] + neighbors[neighbor];

      if (newDistance < distances[neighbor]) {
        distances[neighbor] = newDistance;
      }
    }
  }

  return distances;
}

const result = dijkstra(graph, "A");

console.log(result);
