// TODO(ST002): export async function list(req, res)
// TODO(ST003): export async function create(req, res)

// Temporary exports to fix build errors
export const list = async (req: any, res: any) => {
  // TODO(ST002): implement list function
  res.status(501).json({ message: "Not implemented yet - TODO ST002" });
};

export const create = async (req: any, res: any) => {
  // TODO(ST003): implement create function
  res.status(501).json({ message: "Not implemented yet - TODO ST003" });
};
