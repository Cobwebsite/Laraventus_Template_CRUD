import { join } from 'path';

export class Template extends AventusTemplate {
    protected override meta(): TemplateInfo {
        return {
            name: "Laraventus.CRUD",
            description: "Create an CRUD controller",
            organization: "Cobwebsite",
            installationFolder: "Laraventus/CRUD",
            isProject: true,
            tags: ["Laravel", "CRUD", "Quick"],
            version: "0.0.1",
            allowQuick: true,
            documentation: "https://laraventus.com",
            repository: "https://github.com/Cobwebsite/Laraventus_Template_CRUD",
        };
    }
    protected override async run(destination: string): Promise<void> {
        let path = await this.input({
            title: "Provide a name for your CRUD (ex : User)",
        });
        if(!path) return;

        let useDetails = false;

        const askDetails = await this.select([
            { label: "Unique resource" },
            { label: "Index resource + Details resource" }
        ], {
            title: "Use one resource or separate resources?"
        });

        if(!askDetails) return;


        if(askDetails.label != "Unique resource") {
            useDetails = true;
        }

        const objName = path.split("/").pop()!;
        const _namespace = "App\\Http\\Controllers\\" + path.replace(/\//g, "\\");
        this.registerVar("path", path);
        this.registerVar("_namespace", _namespace);
        this.registerVar("name", objName);


        this.destination = join(this.workspacePath, "app", "Http", "Controllers");

        await this.writeFile((config) => {
            if(config.templatePath.endsWith("readme.md")) {
                return false;
            }
            if(config.templatePath.endsWith("Controller.php")) {
                if(!useDetails) {
                    config.content = config.content.replace("$details", "");
                }
                else {
                    config.content = config.content.replace("$details", `public function defineResourceDetails(): string
    {
        return ${objName}ResourceDetails::class;
    }`);
                    
                }
            }
            if(!useDetails && config.templatePath.endsWith("ResourceDetails.php")) {
                return false;
            }
            return;
        });

        this.openFile(objName + `/${{objName}}Controller.php`);
    }

}