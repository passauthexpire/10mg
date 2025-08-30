### `CONTRIBUTING.md`

# Contributing to 10mg

First of all, thank you for your interest in contributing to 10mg! We welcome contributions that help improve our AI-driven credit scoring solution for healthcare loans. Please follow the steps below to make sure your contribution is as smooth as possible.

## How to Contribute

### 1. Fork the Repository

Start by forking the main repository to your GitHub account. This creates a copy of the project under your account where you can make changes freely without affecting the original project.

1. Navigate to the [10mg repository](https://github.com/Blard-omu/10mg).
2. Click the **Fork** button on the top-right corner of the page.
3. GitHub will create a copy of the repository in your account.

### 2. Clone the Forked Repository

Once you've forked the repository, you need to clone it to your local machine to work on it.

1. Open your terminal (or Git Bash, if you're on Windows).
2. Clone your forked repository using the following command, replacing `your-username` with your GitHub username:

   ```bash
   git clone https://github.com/your-username/10mg.git
   ```

3. Navigate into the project directory:

   ```bash
   cd 10mg
   ```

### 3. Create Your Branch

It's important to create a new branch for each feature or bugfix you work on. This keeps the main branch clean and makes it easier to review your changes.

1. Create a new branch using the following convention: `feature/your-feature-name` or `fix/your-bugfix-name` (use hyphens instead of spaces):

   ```bash
   git checkout -b feature/your-feature-name
   ```

2. Your branch is now created, and you're ready to make your changes.

### 4. Make Your Contributions

Now you can start coding! Follow these best practices while contributing:

- **Follow Code Style Guidelines**: Ensure your code adheres to the style guide used in the project (e.g. Tailwind css class and some custom class defined in tailwind.config file).
- **Write Meaningful Commits**: Make sure each commit is clear and describes the change (e.g., `Add user authentication module` or `Fix bug in scoring algorithm`).
- **Test Your Changes**: Make sure your changes work as expected by testing them locally before committing.

When you're ready to save your progress, use the following commands to stage and commit your changes:

```bash
git add .
git commit -m "A brief message describing your changes"
```

### 5. Pull from Staging/Development Branch to Avoid Conflicts

Before pushing your changes, always ensure that your branch is up to date with the latest code from the staging or development branch. This will help prevent conflicts.

1. Fetch and merge the latest changes from the `staging` or `dev` branch:

   ```bash
   git checkout dev  
   git pull origin dev
   ```

2. Switch back to your feature/bugfix branch:

   ```bash
   git checkout feature/your-feature-name
   ```

3. Merge the changes from `dev` (or `staging`) into your branch:

   ```bash
   git merge dev
   ```

4. Resolve any merge conflicts, if they occur, and commit the merge.

### 6. Push Your Changes to Your Branch

Once you've merged the latest changes from `dev` (or `staging`) and are satisfied with your work, push your changes to your branch on GitHub.

```bash
git push origin feature/your-feature-name
```

### 7. Create a Pull Request

Now that your changes are pushed to your GitHub repository, you can create a pull request to merge them into the main project repository.

1. Go to the original **10mg** repository on GitHub.
2. Click the **Pull Requests** tab, then click **New Pull Request**.
3. Select your branch (`feature/your-feature-name`) as the source branch, and `dev` (or `staging`) as the target branch.
4. Add a descriptive title and write a detailed explanation of the changes you made.
5. Submit the pull request.

### Additional Best Practices for Pull Requests:

- **Keep Pull Requests Small**: Large PRs are harder to review and more likely to cause conflicts. Try to break your changes into small, manageable pieces.
- **Request Reviews**: Once you create a PR, request reviews from relevant team members to get feedback on your code.
- **Respond to Feedback**: Be open to feedback, make any necessary changes, and push them to the same branch. The PR will update automatically.

### Key Points:
1. **Branch Naming**: Clear instructions on how to name branches using the convention `feature/your-feature-name` or `fix/your-bugfix-name`.
2. **Commit Messages**: Emphasized writing clear and meaningful commit messages.
3. **Pulling from Staging/Dev**: A key step to avoid conflicts by pulling the latest changes from the `staging` or `dev` branch before pushing changes.
4. **Best Practices**: Encouraged keeping pull requests small, testing code locally, and responding to feedback.
5. **Folder structure**: Please adhere strict to the folder structure to avoid messy code base.


## Thank You!

Your contributions are what make 10mg better! Thank you for your time and effort in helping us improve our platform. We appreciate every contribution.
