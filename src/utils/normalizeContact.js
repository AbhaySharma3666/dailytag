export const normalizeTaskToContact = (task, currentUser) => {
    if (!task) return null;

    return {
        _id: task._id,
        title: task.title,
        amount: task.amount,
        status: task.status,

        creator: task.creatorId,

        // ✅ ensure acceptedBy exists (important for header logic)
        acceptedBy: task.acceptedBy || {
            _id: currentUser?._id,
            fullName: currentUser?.fullName,
            avatar: currentUser?.avatar,
        },
    };
};