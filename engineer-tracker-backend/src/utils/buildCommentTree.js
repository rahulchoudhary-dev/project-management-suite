function buildCommentTree(comments) {
  const map = {};
  const roots = [];

  comments.forEach((comment) => {
    map[comment.id] = { ...comment.toJSON(), replies: [] };
  });

  Object.values(map).forEach((comment) => {
    if (comment.parentId) {
      map[comment.parentId]?.replies.push(comment);
    } else {
      roots.push(comment);
    }
  });

  return roots;
}

module.exports = buildCommentTree;
