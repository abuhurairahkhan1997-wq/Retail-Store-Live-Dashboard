# Deployment guide (about 25 minutes)

For Windows, with GitHub Desktop.

## 1. Extract the ZIP (2 minutes)
1. Move the ZIP into `Desktop\GitHub`.
2. Right-click it, then choose **Extract All** and **Extract**.
3. Open the extracted folder. Inside is a folder called `Retail-Store-Live-Dashboard`. That inner folder is your website project.

## 2. Open and test it on your computer (5 minutes)
1. Open the inner folder and double-click `index.html`. It opens in your browser. You need no server and no database.
2. Check these:
   - Total sales revenue shows **£21,621.63**.
   - Choose the category **Electronics**. Revenue becomes **£10,086.81**.
   - Click **Reset filters**. It goes back to **£21,621.63**.
   - The lowest stock chart starts with **Digital Kitchen Scale, 35**.

## 3. Create the repository in GitHub Desktop (4 minutes)
1. Click **File > Add local repository > Choose**, and select the inner `Retail-Store-Live-Dashboard` folder.
2. It says this is not a Git repository. Click **create a repository**.
3. Keep the name. Leave the README box unticked, with Git ignore and License set to None. Click **Create repository**.

## 4. Commit and publish (3 minutes)
1. If files are listed under Changes, enter the summary `Add dashboard` and click **Commit to main**.
2. Click **Publish repository**.
3. Untick **Keep this code private**. Free GitHub accounts need a public repository for GitHub Pages.
4. Check that the account is **abuhurairahkhan1997-wq**, then click **Publish repository**.

## 5. Switch on GitHub Pages (3 minutes)
1. Open the repository on github.com and click **Settings > Pages**.
2. Under Source, choose **Deploy from a branch**.
3. Choose **main** and **/ (root)**, then click **Save**.
4. Wait 1 to 3 minutes and refresh the page. Your web address appears at the top.

It should be:
`https://abuhurairahkhan1997-wq.github.io/Retail-Store-Live-Dashboard/`

No other settings are needed. The empty `.nojekyll` file tells GitHub to publish the files as they are.

**Netlify instead?** Sign in at app.netlify.com, choose to add a new site manually, and drag the inner folder onto the page. There is no build command.

## 6. Add the address to the README (3 minutes)
1. Open `README.md` in Notepad.
2. Replace `Not published yet` with your web address, then save.
3. In GitHub Desktop, enter the summary `Add live link`, commit, and click **Push origin**.
4. On the repository page, click the cog beside **About** and paste the address under **Website**.

## 7. Test the public site (3 minutes)
1. Press **Ctrl + Shift + N** in Chrome or Edge to open a private window.
2. Paste the address and repeat the checks from step 2.
3. Open it on your phone too.

## Deployment checklist

- [ ] Opens on my computer
- [ ] Filters and reset work on my computer
- [ ] Repository is public
- [ ] GitHub Pages is on
- [ ] Web address opens in a private window
- [ ] Works on my phone
- [ ] Web address added to the README
- [ ] "My own checks" completed in `docs/ai_prompt_log.md`
- [ ] Web address sent to SkillVersed

The project is not finished until every box is ticked.
