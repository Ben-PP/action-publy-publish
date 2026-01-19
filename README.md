# action-publy-publish

Github Action to trigger a publish on a Publy server. Use this when you have deployed a [Publy server](https://github.com/Ben-PP/publy) and you want to trigger a publish with Github workflow.

# Inputs

| Name      | Required | Description                                                | Example                   |
| :-------- | :------: | :--------------------------------------------------------- | :------------------------ |
| publy-url |   yes    | Url of the Publy server.                                   | `https://publy.example.com` |
| pub       |   yes    | Name of the pub to be published.                           | `mypub`                   |
| api-token |   yes    | API Token for the specified pub. Use secrets for this pls. | `not-real-token`          |
